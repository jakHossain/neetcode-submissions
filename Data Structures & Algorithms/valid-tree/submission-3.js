class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {boolean}
     */
    validTree(n, edges) {
        if (edges.length > n-1) {
            //not enough edges for SCC
            return false;
        } 

        //each index is a node of [0...n-1];
        //contents at index is that node's neighbots
        const adjacencyList = Array.from({length: n}, () => []);

        for (const [node1, node2] of edges) {
            adjacencyList[node1].push(node2);
            adjacencyList[node2].push(node1);
        }

        const visited = new Set();
        function dfs(node, parent) {
            if (visited.has(node)) {
                return false;
            }

            visited.add(node);
            const neighbors = adjacencyList[node];
            for (const nei of neighbors) {
                if (nei === parent) {
                    continue; //not a cyle if parent
                }

                //check that this neighbor's edges lead to distinct paths/nodes
                // not visited (depth first!)
                if (!dfs(nei, node)){
                    return false;
                }
            }

            return true;
        }

      
        return dfs(0, -1) && visited.size === n;
    }
}
