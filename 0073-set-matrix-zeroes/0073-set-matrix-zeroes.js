/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var setZeroes = function(matrix) {
    let rowset=new Set()
    let colset=new Set()

    let m=matrix.length;
    let n=matrix[0].length;

    for(let i=0; i<m; i++){
        for(let j=0; j<n; j++){
            if(matrix[i][j]==0){
                rowset.add(i)
                colset.add(j)
            }
        }
    }

    for(let i=0; i<m; i++){
        for(let j=0; j<n; j++){
            if(rowset.has(i) || colset.has(j)){
                matrix[i][j]=0
            }
        }
    }

    return matrix
};