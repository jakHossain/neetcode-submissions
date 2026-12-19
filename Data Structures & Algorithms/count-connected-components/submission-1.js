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
            //visit from each non visited node.
            //dfs marks each node in component as visit
            //if SCC then only one res++
            //else it loops to other nodes not visited and starts a new dfs and icnrements res
            if (!visit[node]) {
                visit[node] = true;
                dfs(node);
                res++;
            }
        }
        return res;
    }
}
