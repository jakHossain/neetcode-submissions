class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        const cache = new Map();

        function dfs(i) {
            if (i === n) {
                return 1;
            } else if (i > n) {
                return 0;
            }
            if (cache.has(i)) {
                return cache.get(i);
            }
            const nextRecurse = dfs(i +1) + dfs(i+2);
            cache.set(i, nextRecurse);
            return nextRecurse;
        }

        return dfs(0)
    }
}
