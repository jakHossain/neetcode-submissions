class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        const results = [];
        nums.sort((a,b) => a-b);

        function dfs(i, cumSum, state) {
            if (cumSum === target) {
                results.push([...state]);
                return;
            }

            for (let j = i; j < nums.length; j++) {
                const nextSum = cumSum + nums[j];
                if  (nextSum > target) {
                    return;
                } else if (nextSum <= target) {
                    state.push(nums[j]);
                }

                dfs(j, nextSum, state);
                state.pop();
            }

        }

        dfs(0, 0, []);
        return results;
    }
}
