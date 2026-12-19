class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number}
     */
    countComponents(n, edges) {
        const adjList = Array.from({length: n}, ()=>[]);
        const visit = Array(n).fill(false);

        for (const [u,v] of edges) {
            adjList[u].push(v);
            adjList[v].push(u);
        }

        function dfs(node) {
            for (const nei of adjList[node]) {
                if(!visit[nei]) {
                    visit[nei] = true;
                    dfs(nei)
                }
            }
        }

        let res = 0;
        for (let node = 0; node < n; node++) {
            if (!visit[node]) {
                visit[node] = true;
                dfs(node);
                res++;
            }
        }
        return res;
    }
}
