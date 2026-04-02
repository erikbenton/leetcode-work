// https://leetcode.com/problems/clone-graph/description/

// Definition for _Node.
class _Node {
  val: number
  neighbors: _Node[]

  constructor(val?: number, neighbors?: _Node[]) {
    this.val = (val === undefined ? 0 : val)
    this.neighbors = (neighbors === undefined ? [] : neighbors)
  }
}


function cloneGraph(node: _Node | null): _Node | null {
  if (node === null) return null;

  const newNodes = new Map<number, _Node>();

  return cloneNodes(node, newNodes);
};

function cloneNodes(node: _Node, nodeMap: Map<number, _Node>): _Node {
  const entry = nodeMap.get(node.val);
  
  if (entry) return entry;

  const newNode = new _Node(node.val);
  nodeMap.set(newNode.val, newNode);

  for (const neighbor of node.neighbors) {
    if (neighbor !== null) {
      newNode.neighbors.push(cloneNodes(neighbor, nodeMap));
    }
  }

  return newNode;
}