class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        /**
         * [[1],[2,3,4]]
         * [[2,3,4],[1]]
         * [[3,4],[1,2]]
         * [[3],[1,2,3]]
         *
         * min guranteed left edge on subst of rotated array
         * so if arr[l] <= arr[r]. Then arr[l] is mion
         */
        let l = 0;
        let r = nums.length - 1;

        //end condition is when l == r, one number left
        while (l < r) {
            let m = l + Math.floor((r - l) / 2);
            // continue search on half of array with smaller numbers
            if (nums[m] <= nums[r]) {
                r = m;
            } else {
                l = m + 1;
            }
        }

        return nums[l];
    }
}
