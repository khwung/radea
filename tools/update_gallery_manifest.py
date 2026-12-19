#!/usr/bin/env python3
"""라데아 v11 이미지 목록 검사와 공개 이미지 주소 변경. Python 3.8 이상, 표준 라이브러리 전용."""
import argparse
from collections import Counter
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit
from uuid import uuid4

TOOLS = Path(__file__).resolve().parent
PUBLIC = TOOLS.parent / 'public'
MANIFEST = PUBLIC / 'gallery-data.js'
PREFIX = 'window.RADEA_GALLERY_DATA='
LEGACY = 'BK/N/1.png'
COUNTS = {'N': 3075, 'O': 1424, 'Q': 445, 'SK': 310, 'SX': 5000}
# v11 images의 파일 키를 대소문자 그대로 정렬하고 LF로 연결한 UTF-8 바이트의 SHA-256.
IMAGE_KEYS_SHA256 = 'd19c68eb99ec8e6dffc759df15e407a0f81880e3ceaefad1439dfeec2725e591'
V_KEYS = {'V/{}/{}.webp'.format(code, index)
          for code, (lo, hi) in zip('ABCDEFGH', [(1,6),(2,6),(1,6),(2,6),(1,3),(3,3),(3,3),(3,6)])
          for index in range(lo, hi + 1)}


class Invalid(Exception):
    pass


def check(condition, message):
    if not condition:
        raise Invalid(message)


def unique_dict(pairs):
    result = dict(pairs)
    check(len(result) == len(pairs), 'gallery-data.js에 중복된 JSON 키가 있습니다.')
    return result


def origin(value):
    # 공개 HTTPS 원점만 허용한다. 사용자 정보나 인증 문자열을 로그에 남기지 않는다.
    check(isinstance(value, str) and re.fullmatch(r'https://[a-zA-Z0-9.-]+/?', value),
          '경로·인증 정보·쿼리가 없는 공개 HTTPS 기본 주소를 사용하세요.')
    host = urlsplit(value).hostname or ''
    check('.' in host and len(host) <= 253 and
          all(re.fullmatch(r'[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?', label)
              for label in host.split('.')), '공개 호스트 이름을 확인하세요.')
    return value.rstrip('/')


def parse(raw):
    text = raw.decode('utf-8-sig').strip()
    check(text.startswith(PREFIX) and text.endswith(';'), '갤러리 파일 형식이 다릅니다.')
    data = json.loads(text[len(PREFIX):-1], object_pairs_hook=unique_dict)
    origin(data['base'])
    return data


def labels(values, size):
    check(isinstance(values, dict) and set(values) == {str(i) for i in range(1, size + 1)}
          and all(isinstance(v, str) and v.strip() for v in values.values()),
          '표정·장면·특별 이미지 이름을 확인하세요.')


def expected_keys(data):
    images, skills = data['images'], data['skills']
    check(len(images) == 115, '인물 수가 다릅니다.')
    shown = {code for code, groups in images.items() if groups.get('SK')} - {'EE'}
    check(set(skills) == shown and len(shown) == 100, '대표 기술을 공개하는 인물 목록이 다릅니다.')
    counts = Counter()
    ordinary, special = set(), set()
    for code, groups in images.items():
        check('N' in groups and set(groups) <= set(COUNTS), '인물 이미지 분류를 확인하세요.')
        for kind, names in groups.items():
            check(isinstance(names, list) and names and len(set(names)) == len(names),
                  '이미지 목록이 비어 있거나 중복됩니다.')
            counts[kind] += len(names)
            target = special if kind == 'SX' else ordinary
            target.update('{}/{}/{}'.format(code, kind, name) for name in names)
        titles = skills.get(code, [])
        if code in shown:
            check(isinstance(titles, list) and len(titles) == (10 if code == 'BK' else 3)
                  and all(isinstance(v, str) and v.strip() for v in titles),
                  '대표 기술 목록을 확인하세요.')
    check(counts == COUNTS and len(ordinary) == 5254 and len(special) == 5000,
          '일반 또는 SX 이미지 수가 v11 기준과 다릅니다.')
    check(images['BK'] == {'N': ['1.webp','2.webp','15.webp','18.webp','26.webp'],
                           'SK': ['{}.webp'.format(i) for i in range(1, 11)]},
          '이순신의 표정 5장과 기술 10장 구성을 확인하세요.')
    digest = hashlib.sha256('\n'.join(sorted(ordinary | special)).encode('utf-8')).hexdigest()
    check(digest == IMAGE_KEYS_SHA256, '인물 이미지 경로가 v11 기준과 다릅니다.')
    labels(data['emotionLabels'], 30)
    labels(data['specialLabels'], 50)
    labels(data['sceneLabels']['O'], 16)
    labels(data['sceneLabels']['Q'], 5)
    return ordinary, special


def compare(source, found, expected, duplicates=0, unexpected=0):
    missing = expected - found
    extra = len(found - expected) + unexpected
    if missing or extra or duplicates:
        details = '누락 {}건, 추가 {}건, 중복 {}건'.format(len(missing), extra, duplicates)
        if missing:
            details += ' / 누락 예시 ' + ', '.join(sorted(missing)[:3])
        raise Invalid(source + ' 검사 실패. ' + details)


def listing(path, expected):
    # 영물은 V/에서만 찾는다. 인물은 두 접두어를 하나의 키로 대조한다.
    seen = set()
    duplicates = extra = 0
    legacy = False
    with path.open('r', encoding='utf-8-sig') as stream:
        for line in stream:
            key = line.rstrip('\r\n')
            if not key:
                continue
            if key.startswith('character/'):
                key = key[len('character/'):]
                if key.startswith('V/'):
                    extra += 1
                    continue
            if key == LEGACY:
                duplicates += int(legacy)
                legacy = True
            elif key not in expected:
                extra += 1
            elif key in seen:
                duplicates += 1
            else:
                seen.add(key)
    compare('입력 파일', seen, expected, duplicates, extra)
    return legacy


def local(ordinary):
    check(PUBLIC.is_dir() and not PUBLIC.is_symlink(), 'public 폴더를 확인하세요.')
    for folder, expected in [('character', ordinary), ('V', V_KEYS)]:
        root = PUBLIC / folder
        check(root.is_dir() and not root.is_symlink(), '공개 이미지 폴더를 확인하세요.')
        found = set()
        for path in root.rglob('*'):
            check(not path.is_symlink(), '이미지 폴더에 심볼릭 링크가 있습니다.')
            if path.is_dir():
                continue
            key = path.relative_to(root if folder == 'character' else PUBLIC).as_posix()
            check(path.is_file(), '일반 파일이 아닌 항목이 있습니다.')
            if key in expected:
                with path.open('rb') as stream:
                    header = stream.read(16)
                check(header[:4] == b'RIFF' and header[8:12] == b'WEBP' and
                      header[12:] in (b'VP8 ', b'VP8L', b'VP8X') and
                      int.from_bytes(header[4:8], 'little') + 8 == path.stat().st_size,
                      'WebP 헤더 또는 파일 크기 오류. ' + key)
            found.add(key)
        compare('public/' + folder, found, expected)


def replace_base(raw, data, new_url):
    # JSON 전체를 다시 만들지 않아 이미지 순서·이름과 나머지 바이트가 그대로 남는다.
    matches = list(re.finditer(rb'"base"\s*:\s*"([^"]*)"', raw))
    check(len(matches) == 1, '기본 주소 위치를 확인할 수 없습니다.')
    start, end = matches[0].span(1)
    result = raw[:start] + new_url.encode('ascii') + raw[end:]
    check(parse(result) == dict(data, base=new_url), '주소 외에 변경된 항목이 있습니다.')
    return result


def save(raw, result):
    token = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ') + '-' + uuid4().hex[:10]
    backup = TOOLS / ('gallery-data.' + token + '.js.bak')
    temp = TOOLS / ('.gallery-data.' + token + '.tmp')
    made_backup = made_temp = False
    try:
        with temp.open('xb') as stream:
            made_temp = True
            stream.write(result)
            stream.flush()
            os.fsync(stream.fileno())
        check(temp.read_bytes() == result, '임시 파일 검증에 실패했습니다.')
        check(not MANIFEST.is_symlink() and MANIFEST.read_bytes() == raw,
              '검사 중 원본이 변경되어 중단했습니다.')
        with backup.open('xb') as stream:
            made_backup = True
            stream.write(raw)
            stream.flush()
            os.fsync(stream.fileno())
        check(backup.read_bytes() == raw, '백업 파일 검증에 실패했습니다.')
        os.replace(temp, MANIFEST)
    except BaseException:
        if made_temp and temp.exists():
            temp.unlink()
        if made_backup and backup.exists():
            backup.unlink()
        raise
    return backup


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('listing', type=Path, help='rclone lsf --recursive --files-only로 만든 전체 파일 목록')
    parser.add_argument('--base-url', help='변경할 공개 HTTPS 원점. 인증 정보는 입력하지 마세요.')
    parser.add_argument('--write', action='store_true', help='검사 통과 시 주소 변경과 원본 백업을 실행')
    parser.add_argument('--characters-only', action='store_true',
                        help='인물 10,254장만 있는 원격 목록을 검사합니다. 영물은 로컬에서 검사합니다.')
    args = parser.parse_args()
    check(not MANIFEST.is_symlink() and MANIFEST.is_file(), 'public/gallery-data.js 위치를 확인하세요.')
    raw = MANIFEST.read_bytes()
    data = parse(raw)
    ordinary, special = expected_keys(data)
    new_url = origin(args.base_url) if args.base_url is not None else data['base']
    expected = ordinary | special
    if not args.characters_only:
        expected |= V_KEYS
    legacy = listing(args.listing, expected)
    local(ordinary)
    result = replace_base(raw, data, new_url) if new_url != data['base'] else raw
    print('인물 115명 경로 일치. 일반 5,254장(N 3,075 / O 1,424 / Q 445 / SK 310), SX 5,000장.')
    print('영물 31장 로컬 확인.' if args.characters_only else '영물 31장 목록과 로컬 확인.')
    if legacy:
        print('이전 BK/N/1.png 한 건을 목록 대조에서 제외했습니다.')
    if not args.write:
        print('검사 전용. 파일 변경 없음.' + (' 기본 주소 변경 예정.' if result != raw else ''))
    elif raw == result:
        print('변경할 주소가 없어 원본과 백업을 만들거나 변경하지 않았습니다.')
    else:
        backup = save(raw, result)
        print('기본 주소만 변경했습니다. 백업 위치 tools/' + backup.name)


if __name__ == '__main__':
    try:
        main()
    except Invalid as exc:
        print('중단. ' + str(exc), file=sys.stderr)
        sys.exit(1)
    except (OSError, ValueError, TypeError, KeyError, AttributeError, OverflowError, RecursionError):
        print('중단. 파일 위치·읽기 권한·UTF-8 형식·갤러리 자료 구조를 확인하세요.', file=sys.stderr)
        sys.exit(1)
