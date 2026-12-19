/**
 * @param {number[]} flowerbed
 * @param {number} n
 * @return {boolean}
 */
var canPlaceFlowers = function (flowerbed, n) {
     if(flowerbed.length==1 ){
        if(flowerbed[0]==0 && n==1){
            return true
        }
    }
    if(n==0){
        return true
    }
    let i = 0;
    let j = 0;

    let findPlace = 0
    while (j < flowerbed.length) {

        if (flowerbed[j] == 0) {
            if (j == 0) {
                if (flowerbed[j + 1] == 0) {
                    findPlace++
                    j=j+1
                }
            } else if (j == flowerbed.length - 1) {
                if (flowerbed[j - 1] == 0) {
                    findPlace++
                    j=j+1
                }
            } else {
                if (flowerbed[j - 1] == 0 && flowerbed[j + 1] == 0) {
                    findPlace++
                    j=j+1
                }
            }
        }
        if (findPlace == n) {
            return true
        }
        j++
    }
    return false
};