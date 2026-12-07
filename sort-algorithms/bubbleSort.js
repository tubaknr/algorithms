/*
Nasıl Çalışır?
Dizideki tüm sayılar ikili ikili karşılaştırılırlar.
Sağdaki eleman soldakinden küçükse yer değişirler, böylelikle
Büyük olanlar sağda kümelenir, küçük olanlar solda.
Bu şekilde tüm dizi boyunca bu döngü terkar eder.
Big O Average Case: O(n^2)
*/

function bubbleSort(array) {
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - 1 - i; j++) {
      // burada her turda bulunan en büyük eleman, listenin en sonuna atılır. 
      // bu şekilde büyük elemanlar listenin sağında birikecek şekilde turlanır.
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
      }
    }
  }
  return array;
}

// Test
console.log(bubbleSort([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]
