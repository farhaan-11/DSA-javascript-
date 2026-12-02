/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var spiralOrder = function (matrix) {

    let row = matrix.length;
    let col = matrix[0].length;

    let result = []

    let top = 0;
    let bottom = row - 1
    let left = 0;
    let right = col - 1

    function storenumber(matrix, top, bottom, left, right) {

        if (top > bottom || left > right) {
            return
        }
        //    right--
        for (let j = left; j <= right; j++) {
            result.push(matrix[top][j])
        }
        // bottom ---
        for (let j = top + 1; j <= bottom; j++) {
            result.push(matrix[j][right])
        }
        // LEFT
       if(top<bottom){
         for (let j = right - 1; j >= left; j--) {
            result.push(matrix[bottom][j])
        }
       }

        //  up

        if(left<right){
            for (let j = bottom - 1; j >= top+1; j--) {
            result.push(matrix[j][left])
        }
        }

        storenumber(matrix, top + 1, bottom - 1, left + 1, right - 1)


    }

     storenumber(matrix, top, bottom, left, right)

    return result;
};