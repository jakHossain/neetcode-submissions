class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {

        const cache = new Map();
        function climb(i) {
            if (i > n) return false;
            if (i === n) return true;

            if (cache.has(i)) {
                return cache.get(i);
            }

            const ways = climb(i+1) + climb(i+2);
            cache.set(i, ways);

            return ways;
        }

        return climb(0);
    }
}
