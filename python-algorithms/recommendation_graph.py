"""Graph-based product recommendation engine."""

from collections import defaultdict, deque
from typing import List, Set


class ProductGraph:
    def __init__(self):
        self.adjacency: dict = defaultdict(set)
        self.product_categories: dict = {}
        self.product_tags: dict = {}

    def add_product(self, product_id: str, category: str, tags: List[str] = None):
        self.product_categories[product_id] = category
        self.product_tags[product_id] = set(tags or [])

    def add_edge(self, p1: str, p2: str, weight: float = 1.0):
        self.adjacency[p1].add((p2, weight))
        self.adjacency[p2].add((p1, weight))

    def connect_similar(self, product_id: str, all_products: List[dict]):
        cat = self.product_categories.get(product_id)
        tags = self.product_tags.get(product_id, set())
        for p in all_products:
            pid = str(p.get("_id", p.get("id", "")))
            if pid == product_id:
                continue
            score = 0
            if p.get("category") == cat:
                score += 2
            ptags = set(p.get("tags", []))
            score += len(tags & ptags)
            if score > 0:
                self.add_edge(product_id, pid, score)

    def recommend(
        self,
        seed_ids: List[str],
        interests: List[str] = None,
        limit: int = 12,
        exclude: Set[str] = None,
    ) -> List[str]:
        exclude = exclude or set()
        scores: dict = defaultdict(float)
        interests = set((interests or []))

        for seed in seed_ids:
            if seed not in self.adjacency:
                continue
            visited = {seed}
            queue = deque([(seed, 1.0)])
            while queue:
                node, weight = queue.popleft()
                for neighbor, edge_w in self.adjacency[node]:
                    if neighbor in visited or neighbor in exclude:
                        continue
                    visited.add(neighbor)
                    combined = weight * edge_w * 0.5
                    scores[neighbor] += combined
                    cat = self.product_categories.get(neighbor, "")
                    if cat in interests:
                        scores[neighbor] += 3
                    queue.append((neighbor, combined))

        ranked = sorted(scores.items(), key=lambda x: -x[1])
        return [pid for pid, _ in ranked[:limit]]


_graph = ProductGraph()


def build_graph(products: List[dict]):
    global _graph
    _graph = ProductGraph()
    for p in products:
        pid = str(p.get("_id", p.get("id", "")))
        _graph.add_product(pid, p.get("category", ""), p.get("tags", []))
    for p in products:
        pid = str(p.get("_id", p.get("id", "")))
        _graph.connect_similar(pid, products)


def get_recommendations(
    product_ids: List[str], interests: List[str] = None, limit: int = 12
) -> List[str]:
    return _graph.recommend(product_ids, interests, limit, exclude=set(product_ids))
