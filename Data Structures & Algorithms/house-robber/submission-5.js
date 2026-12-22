class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {

        const cache = new Map();

        function robHouse(i) {
            if (i >= nums.length) return 0;
            if (cache.has(i)) return cache.get(i);

            const maxFromI = Math.max(nums[i] + robHouse(i+2), robHouse(i+1));
            cache.set(i, maxFromI);
            return maxFromI;
        }

        return robHouse(0);
    }
}
