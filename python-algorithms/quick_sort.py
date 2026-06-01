"""Quick Sort for product lists."""

from typing import Callable, List, Any


def quick_sort(arr: List[Any], key: Callable, reverse: bool = False) -> List[Any]:
    if len(arr) <= 1:
        return arr

    pivot = arr[len(arr) // 2]
    pivot_val = key(pivot)

    left = [x for x in arr if key(x) < pivot_val]
    mid = [x for x in arr if key(x) == pivot_val]
    right = [x for x in arr if key(x) > pivot_val]

    result = quick_sort(left, key) + mid + quick_sort(right, key)
    if reverse:
        result.reverse()
    return result


SORT_KEYS = {
    "price_asc": lambda p: p.get("price", 0),
    "price_desc": lambda p: p.get("price", 0),
    "popularity": lambda p: p.get("popularity", 0),
    "ratings": lambda p: p.get("rating", 0),
    "newest": lambda p: p.get("createdAt", "") or "",
}
