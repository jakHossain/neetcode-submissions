class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {

        const cache = new Map();

        function rob(i) {
            if (i >= nums.length) return 0;
            if (cache.has(i)) {
                return cache.get(i);
            }

            const skipRob = Math.max(rob(i+1), nums[i] + rob(i+2));
            cache.set(i, skipRob);
            return skipRob;
        }

        let max = 0;

        for (let i = 0; i < nums.length; i++) {
            max = Math.max(max, rob(i));
        }

        return max;

    }
}
