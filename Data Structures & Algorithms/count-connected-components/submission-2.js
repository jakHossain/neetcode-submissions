class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number}
     */
    countComponents(n, edges) {

        const adj = Array.from({length: n}, () => []);

        for (const [u,v] of edges) {
            adj[u].push(v);
            adj[v].push(u);
        }

        const visited = new Set(); //also used to track if connected
        function dfs(node) {
            visited.add(node);
            for (const nei of adj[node]){
                if (visited.has(nei)) {
                    continue;
                }
                dfs(nei);
            }
        }

        let count = 0;

        for (let i = 0; i < n; i++) {
            if (visited.has(i)) continue;
            count++;
            dfs(i);
        }

        return count;
    }
}
