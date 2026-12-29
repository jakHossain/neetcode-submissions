class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {

        const ROWS = grid.length;
        const COLS = grid[0].length;

        const directions = [
            [0,-1],
            [0,1],
            [1, 0],
            [-1,0],
        ]

        let islandCount = 0;
        function dfs(r,c) {
            //exit if out of bounds
            if (r >= ROWS 
            || r < 0 
            || c >= COLS 
            || c < 0
            || grid[r][c] === "0"
            ) {
                return;
            }

            if (grid[r][c] === "1") {
                grid[r][c] = "0";
            }

            for (const [rMod, cMod] of directions) {
                dfs(r + rMod, c + cMod);
            }
        }

        for (let r= 0; r < ROWS; r++) {
            for (let c=0; c < COLS; c++) {
                if (grid[r][c] === "1") {
                    islandCount++;
                    dfs(r,c); //visit mark all parts of this island
                }
            }
        }

        return islandCount;

    }
}
