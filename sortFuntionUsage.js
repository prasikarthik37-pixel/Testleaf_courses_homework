const numbers = [4, 2, 7, 2, 4, 4, 4, 1];
const sortedNumbers = numbers.sort((a, b) => a - b);

function findDuplicates(arr) {
    const duplicateNUmbers = [];
    let isDuplicate = true;

    for (let i = 1; i < arr.length; i++) {
        let shouldAddDuplicate = false;
        if (arr[i] === arr[i - 1]) {
            if (isDuplicate === true) {
                shouldAddDuplicate = true;
            }
            isDuplicate = false;
        } else {
            isDuplicate = true;
        }

        if (shouldAddDuplicate === true) {
            duplicateNUmbers.push(arr[i]);
        }
    }

    return duplicateNUmbers;
}

console.log(findDuplicates(sortedNumbers));