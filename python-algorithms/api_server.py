"""Flask API exposing Trie search, Graph recommendations, and sorting."""

import json
import os
from flask import Flask, request, jsonify
from flask_cors import CORS

from trie_search import build_trie, search
from recommendation_graph import build_graph, get_recommendations
from quick_sort import quick_sort, SORT_KEYS
from merge_sort import merge_sort

app = Flask(__name__)
CORS(app)

PRODUCTS_FILE = os.path.join(os.path.dirname(__file__), "products_cache.json")
_products: list = []
_keywords: list = []


def load_products():
    global _products, _keywords
    if os.path.exists(PRODUCTS_FILE):
        with open(PRODUCTS_FILE, encoding="utf-8") as f:
            _products = json.load(f)
    else:
        _products = _default_products()
        with open(PRODUCTS_FILE, "w", encoding="utf-8") as f:
            json.dump(_products, f)

    _keywords = []
    for p in _products:
        _keywords.append(p["name"].lower())
        _keywords.extend([t.lower() for t in p.get("tags", [])])
        _keywords.append(p.get("brand", "").lower())
    _keywords.extend(
        [
            "iphone 15",
            "iphone 15 plus",
            "iphone charger",
            "iphone cover",
            "samsung galaxy",
            "nike shoes",
            "adidas running",
        ]
    )
    build_trie(list(set(k for k in _keywords if k)))
    build_graph(_products)


def _default_products():
    return [
        {"_id": "1", "name": "iPhone 15", "category": "Mobiles", "price": 79999, "rating": 4.8, "popularity": 100, "tags": ["iphone", "apple"]},
        {"_id": "2", "name": "iPhone 15 Plus", "category": "Mobiles", "price": 89999, "rating": 4.7, "popularity": 90, "tags": ["iphone"]},
        {"_id": "3", "name": "iPhone Charger", "category": "Accessories", "price": 1999, "rating": 4.5, "popularity": 80, "tags": ["iphone", "charger"]},
    ]


@app.route("/health")
def health():
    return jsonify({"status": "ok", "service": "madcart-python"})


@app.route("/search")
def api_search():
    q = request.args.get("q", "")
    limit = int(request.args.get("limit", 10))
    return jsonify(search(q, limit))


@app.route("/recommend", methods=["POST"])
def api_recommend():
    data = request.get_json() or {}
    product_ids = data.get("product_ids", [])
    interests = data.get("interests", [])
    ids = get_recommendations(product_ids, interests, 12)
    if not ids and _products:
        ids = [str(p["_id"]) for p in sorted(_products, key=lambda x: -x.get("popularity", 0))[:12]]
    return jsonify({"product_ids": ids})


@app.route("/sort", methods=["POST"])
def api_sort():
    data = request.get_json() or {}
    products = data.get("products", [])
    sort_by = data.get("sort_by", "price_asc")
    key_fn = SORT_KEYS.get(sort_by, SORT_KEYS["price_asc"])
    reverse = sort_by in ("price_desc", "popularity", "ratings")

    if sort_by in ("price_asc", "price_desc"):
        sorted_products = quick_sort(products, key_fn, reverse=reverse)
    else:
        sorted_products = merge_sort(products, key_fn, reverse=reverse)

    return jsonify({"products": sorted_products})


@app.route("/reload", methods=["POST"])
def reload():
    load_products()
    return jsonify({"loaded": len(_products)})


if __name__ == "__main__":
    load_products()
    app.run(host="0.0.0.0", port=8000, debug=True)
