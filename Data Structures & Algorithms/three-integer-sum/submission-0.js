class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {

        const claimedIdx = new Set();
        const result = []

        for (let i=0; i < nums.length; i++) {
            let j = i +1;
            let k = nums.length -1;
            while (j < k) {
                while (claimedIdx.has(j)) {
                    j++;
                }
                while (claimedIdx.has(k)){
                    k--;
                }

                if (j > k || k < i) break;

                if (nums[i] +  nums[j] + nums[k] === 0) {
                    result.push([nums[i],nums[j],nums[k]]);
                    claimedIdx.add(i);
                    claimedIdx.add(j);
                    claimedIdx.add(k);
                    break;
                }
                
                j++;
                k--;
            }
        }

        return result;
    }
}
