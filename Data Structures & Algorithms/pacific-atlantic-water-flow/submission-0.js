class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        let ROWS = heights.length;
        let COLS = heights[0].length;
        let directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];
        let pac = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
        let atl = Array.from({ length: ROWS }, () => Array(COLS).fill(false));

        function dfs(r, c, flowMatrix, prevHeight) {

            if (
                r < 0 || c < 0 
                || r >= ROWS || c >= COLS 
                || flowMatrix[r][c] 
                || heights[r][c] < prevHeight
                ) {
                //cases where water flow already recorded/in ocean
                return;
            }

            flowMatrix[r][c] = true;
            directions.forEach(([rMod, cMod]) => {
                dfs(r + rMod, c + cMod, flowMatrix, heights[r][c]);
            })
        }

        for (let c = 0; c < COLS; c++) {
            dfs(0, c, pac, heights[0][c]);
            dfs(ROWS-1, c, atl, heights[ROWS-1][c]);
        }

        for (let r = 0; r < ROWS; r++) {
            dfs(r, 0, pac, heights[r][0]);
            dfs(r, COLS-1, atl, heights[r][COLS-1]);
        }

        const results = [];

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (pac[r][c] && atl[r][c]){
                    results.push([r,c]);
                }
            }
        }

        return results;
    }
}
