
const homeworks = [
    new ExtendedHomework('Mathematics', new Date('2024-02-15'), false, 'hard'),
    new ExtendedHomework('Literature', new Date('2024-02-10'), true, 'easy')
];


console.log('Displaying homework assignments:');
homeworks.forEach((homework, index) => {
    console.log(`\nHomework ${index + 1}:`);
    homework.show();
});


console.log('\n=== Additional Demonstrations ===');


const hw = homeworks[0];
console.log(`Original subject: ${hw.subject}`);
hw.subject = 'Advanced Mathematics';
console.log(`Updated subject: ${hw.subject}`);


const hwCopy = hw.copy();
console.log('\nCopy demonstration:');
hwCopy.show();


const hwClone = ExtendedHomework.clone(hw);
console.log('\nClone demonstration:');
hwClone.show();
console.log(`Are original and clone the same? ${hw === hwClone}`);


console.log('\nDelete demonstration:');
hw.delete();
console.log('After deletion - trying to show:');
hw.show();