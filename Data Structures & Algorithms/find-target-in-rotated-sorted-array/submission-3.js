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
            //3 - 5 = -2
            const diff = target - nums[m];
            if (diff > 0) {
                //need to go larger,
                if (nums[m] < nums[r]) {
                    //larger right side
                    l = m+1;
                } else {
                    // larger left side
                    r = m -1;
                }
            } else {
                //need to go smaller
                  if (nums[m] < nums[r]) {
                    //left side smaller
                    r = m - 1;
                  } else {
                    //right side smaller
                    l = m + 1;
                  }
            }           
        }

        return -1;
    }
}
