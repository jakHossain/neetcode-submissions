class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {

        const len = nums.length;
        if (len === 1) return nums[0];

        const cache = new Map();

        function robHouse(i, fromZero) {
            if (fromZero) {
                if (i >= len -1 ) return 0; //exclude last house
            } else {
                if (i >= len) return 0;
            }

            const key = `${i}-${fromZero}`;
            if (cache.has(key)) return cache.get(key);

            const val = Math.max(nums[i] + robHouse(i+2, fromZero || i === 0), robHouse(i+1, fromZero));
            cache.set(key, val);
            return val;
        }

        return Math.max(robHouse(0, true), robHouse(1, false));
    }
}
