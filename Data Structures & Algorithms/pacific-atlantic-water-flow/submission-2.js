class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {

        const ROWS = heights.length;
        const COLS = heights[0].length;

        const paci = Array.from({length: ROWS}, () => new Array(COLS).fill(false));//nodes that pacific can reach
        const atl = Array.from({length: ROWS}, () => new Array(COLS).fill(false));//nodes that pacific can reach


        const direction = [
            [0,1],
            [0,-1],
            [1,0],
            [-1,0],
        ];

        function dfs(r, c, matrix, lastHeight) {
            if (r < 0 || c < 0 || c >= COLS || r >= ROWS || matrix[r][c]) {
                return;
            }

            if (heights[r][c] < lastHeight) {
                return; // we walking from ocean so heights should increase
            }

            matrix[r][c] = true;
            direction.forEach(([rMod, cMod]) => {
                dfs(r + rMod, c+cMod, matrix, heights[r][c]);
            })
        }

        // track pacific nodes
        for (let c = 0; c < COLS; c++) {
            dfs(0, c, paci, -Infinity);
            dfs(ROWS-1, c, atl, -Infinity);
        }

        // track pacific nodes
        for (let r = 0; r < ROWS; r++) {
            dfs(r, 0, paci, -Infinity);
            dfs(r, COLS-1, atl, -Infinity);

        }

        const results = [];

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (paci[r][c] && atl[r][c]) {
                    results.push([r,c]);
                }
            }
        }

        return results;

    }
}
