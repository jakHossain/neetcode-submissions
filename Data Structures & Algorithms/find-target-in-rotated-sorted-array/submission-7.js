class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let l = 0;
        let r = nums.length -1;

        while (l <= r) {
            const m = Math.floor((l +r )/2);
            if (nums[m] === target) {
                return m;
            }

            const diff = target - nums[m]; // 1- 2 = -1
            const lDiff = Math.abs(target - nums[l]);// 1 - 5 = -4 = 4
            const rDiff = Math.abs(target - nums[r]); // 1 - 

            if (lDiff < rDiff) {
                // moving left takes us closer to target
                r = m-1;
            } else {
                //moving right takes us closer to target
                l = m +1;
            }
        }

        return -1;
    }
}
