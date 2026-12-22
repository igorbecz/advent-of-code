# Day 06 Solution Review & Findings

Review of [solve.ts](./solve.ts) (high-level assessment and general guidance, without direct solutions or specific code changes).

## Overall Assessment

Your overall intuition is **moving in a good high-level direction**, even though the current grid-filling mechanism won't work as written.

### What's working well
- **Graph modeling + BFS:** Turning the input into an undirected adjacency map (`buildGraph`) and expanding outward from a starting node is a natural fit for reconstructing a grid from neighbor relationships.
- **Thinking about orientation:** Recognizing that a grid has rotational and reflectional symmetry (and that you need to fix an initial orientation, as attempted with `directionsVariants`) is an important insight.

---

## Why the Current Part 2 Approach Breaks

1. **Neighbor order has no spatial meaning:**  
   In `bfsFillGrid`, a neighbor's index `i` in `node.neighbours` is mapped directly to a compass direction in `directionsVariants[direction]`. However, `node.neighbours` is ordered purely by the order edges appear in the input file, not `[top, right, bottom, left]`. Every node's neighbor list has its own arbitrary ordering, so a single global `direction` index cannot align them.

2. **BFS trees ignore the edges that determine geometry:**  
   By only inspecting *unvisited* neighbors, you discard edges back to *already-visited* nodes. On a 2D grid, those "cross-edges" (4-node cycles/squares) and node degrees (corners vs. borders vs. interior) are the exact clues that determine where a node must sit relative to its neighbors.

3. **Hardcoded seeds don't generalize:**  
   Pre-placing nodes `1`, `2`, and `3` at hardcoded coordinates only applies to [sample.txt](./sample.txt), and `bfsFillGrid` doesn't actually use those pre-placed nodes to infer orientation when expanding from `1`.

---

## General Tips & Suggestions

- **Check `buildGraph` for edge overwrites:**  
  Look closely at the `else` branch inside the neighbor loop in `buildGraph`. If a neighbor node already exists in the map *and* already contains the current node, that `else` block can still execute and overwrite the neighbor's existing adjacency list. Separating node creation from neighbor insertion (and making it idempotent) will prevent subtle graph corruption.

- **Anchor using graph structure instead of node IDs:**  
  Instead of hardcoding specific node numbers from the sample, think about how you can identify a corner or edge node purely from its properties in the graph (such as degree / neighbor count, or relationships to other nodes). Fixing one corner at `(0, 0)` and choosing directions for its two neighbors locks in the grid's orientation for any input.

- **Use constraints from already-placed nodes (squares/cycles):**  
  Rather than guessing a direction from a neighbor's array index, think about how a 2D grid restricts positions locally. Once a couple of adjacent nodes are placed, look at unplaced nodes that connect to *multiple* already-placed nodes (or complete a 4-cycle)—those shared connections tightly constrain which grid cell a node must occupy.

- **Avoid pre-allocating a huge `10000 x 10000` grid:**  
  A map of coordinates-to-values (or starting from `(0, 0)` and growing only as needed) avoids guessing grid bounds and saves a lot of memory.

- **Small performance tip:**  
  In `bfs` and `bfsFillGrid`, tracking `visited` with a `Set` instead of `Array.includes` and `queue.filter` will scale much better when moving from [sample.txt](./sample.txt) to [input.txt](./input.txt).
