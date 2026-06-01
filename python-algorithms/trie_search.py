"""Trie-based search with autocomplete and typo correction."""

from collections import defaultdict


class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False
        self.frequency = 0


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str, freq: int = 1):
        node = self.root
        for char in word.lower():
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True
        node.frequency += freq

    def search_prefix(self, prefix: str, limit: int = 10) -> list:
        prefix = prefix.lower()
        node = self.root
        for char in prefix:
            if char not in node.children:
                return []
            node = node.children[char]

        results = []

        def dfs(n, path):
            if len(results) >= limit:
                return
            if n.is_end:
                results.append((path, n.frequency))
            for ch, child in sorted(n.children.items()):
                dfs(child, path + ch)

        dfs(node, prefix)
        results.sort(key=lambda x: (-x[1], x[0]))
        return [r[0] for r in results[:limit]]

    def correct_typo(self, word: str, max_dist: int = 2) -> str:
        word = word.lower()
        candidates = self.search_prefix(word[:3], 50) if len(word) >= 3 else []
        if word in candidates:
            return word

        def edit_distance(s1, s2):
            if len(s1) < len(s2):
                return edit_distance(s2, s1)
            if not s2:
                return len(s1)
            prev = list(range(len(s2) + 1))
            for i, c1 in enumerate(s1):
                curr = [i + 1]
                for j, c2 in enumerate(s2):
                    curr.append(
                        min(prev[j + 1] + 1, curr[j] + 1, prev[j] + (c1 != c2))
                    )
                prev = curr
            return prev[-1]

        best = word
        best_dist = max_dist + 1
        for c in candidates:
            d = edit_distance(word, c)
            if d < best_dist:
                best_dist = d
                best = c
        return best


# Global trie instance populated at runtime
_product_trie = Trie()
_keywords: list = []


def build_trie(keywords: list):
    global _product_trie, _keywords
    _product_trie = Trie()
    _keywords = keywords
    for kw in keywords:
        _product_trie.insert(kw.lower())


def search(query: str, limit: int = 10) -> dict:
    q = query.strip().lower()
    if not q:
        return {"suggestions": [], "corrected": query}

    corrected = _product_trie.correct_typo(q)
    suggestions = _product_trie.search_prefix(corrected if corrected else q, limit)

    if not suggestions:
        suggestions = _product_trie.search_prefix(q[: max(1, len(q) - 1)], limit)

    return {"suggestions": suggestions, "corrected": corrected if corrected != q else query}
