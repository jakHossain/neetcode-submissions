class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const record = new Map();

        for (let i = 0; i < nums.length; i++) {
            const compliment = target - nums[i];

            if (record.has(compliment)) {
                return [i, record.get(compliment)];
            }

            record.set(nums[i], i);
        }

        return null;
    }
}
