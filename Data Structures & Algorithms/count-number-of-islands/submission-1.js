class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        const ROWS = grid.length;
        const COLS = grid[0].length;

        const direction = [
            [1,0],
            [-1,0],
            [0,1],
            [0,-1]
        ]

        let islandCount = 0;
        function dfs(r, c, fromLand) {
            if (r < 0 || c < 0 || r >= ROWS || c >= COLS) {
                return;// out of bounds
            }

            if (grid[r][c] === "0" || grid[r][c] === "") {
                return; //not island or visited
            }


            if (!fromLand) {
                //only increment if found new island
                islandCount++;
            }

            grid[r][c] = "";

            direction.forEach(([rMod, cMod]) => {
                dfs(r+rMod,c + cMod, true);
            })
        }

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                dfs(r, c, false);
            }
        }

        console.log(grid);

        return islandCount;
    }
}
