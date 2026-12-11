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
            //1 - 5 = -4
            const diff = target - nums[m]; // 1- 5 =-4 
            const lDiff = Math.abs(diff - (nums[l] - nums[m]));//-4 - 3 - 5 = -4 - -2 = -2
            const rDiff = Math.abs(diff - (nums[r] - nums[m])); // -4 - 2 - 5 = -4 - -3 = -1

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
