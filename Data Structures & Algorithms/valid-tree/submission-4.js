class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {boolean}
     */
    validTree(n, edges) {

        // tree is a SCC graph
        if (n -1 !==  edges.length) {
            // property of SCC, but not only
            return false;
        }
        // only one path from one node to another

        //find way to represent graph, adj
        const adjList = Array.from({length: n}, () => []);
        for (const [u,v] of edges) {
            adjList[u].push(v);
            adjList[v].push(u);
        }

        const visited = new Set();
        function dfs(node, parent) {
            if (visited.has(node)) {
                // already visited via other path, not tree
                return false;
            }
            visited.add(node);
            const neighbors = adjList[node];
            for (const neigh of neighbors) {
                if (neigh === parent) {
                    continue;
                }

                if (!dfs(neigh, node)) {
                    return false;
                }
            }
            return true;
        }

        return dfs(0, null) && visited.size === n; //n = visited ensures scc too

    }
}
