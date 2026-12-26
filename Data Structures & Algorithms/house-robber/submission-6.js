class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {

        const cache = new Map();
        function doRob(i) {
            if (i >= nums.length) return 0;
            if (cache.has(i)) return cache.get(i);
            const maxFrom = Math.max(nums[i] + doRob(i+2), doRob(i+1));
            cache.set(i, maxFrom);
            return maxFrom;
        }

        return doRob(0);
    }
}
