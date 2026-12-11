class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        if (nums.length ===1) return 0;
        let l = 0;
        let r = nums.length -1;
        while (l < r-1) {
            const m = l + Math.floor((r-l) /2);
            console.log("before" ,m,l,r)
            const testVal = nums[m]
            if (testVal === target) {
                return m;
            } else if (testVal > target) {
                r = m;
            } else {
                l = m;
            }
            console.log("after", m,l,r)
        }

        return -1;

    }
}
