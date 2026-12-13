class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {
        nums.sort((a,b) => a-b);
        const res = [];

        function dfs(i, cur, total) {
            if (total === target) {
                res.push([...cur]);
                return;
            }
            // []
            // [0,[],0]
            // [0, [2],2]
            // [0, [2,2],4]
            // [0, [2,2,2],6]
            // [0, [2,2,2],8] // after this we get total 10 and exit
            //     [0, [2,2],4] // continues from [2,2,2] 6, pops off last 2 to get to 4
            //     [1, [2,2,5], 9]

            for (let j = i; j < nums.length; j++) {
                if (total + nums[j] > target) {
                    return;//early exit, thigns too big after
                }

                cur.push(nums[j]);
                dfs(j, cur, total + nums[j]);
                cur.pop();
            }
        }

        dfs(0,[], 0);
        return res;
    }
}
