"""Merge Sort for stable product sorting."""

from typing import Callable, List, Any


def merge(left: List[Any], right: List[Any], key: Callable, reverse: bool) -> List[Any]:
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        lv, rv = key(left[i]), key(right[j])
        take_left = (lv <= rv) if not reverse else (lv >= rv)
        if take_left:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result


def merge_sort(arr: List[Any], key: Callable, reverse: bool = False) -> List[Any]:
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid], key, reverse)
    right = merge_sort(arr[mid:], key, reverse)
    return merge(left, right, key, reverse)
