// Homework.js
class Homework {
    #subject;
    #dueDate;
    #isCompleted;
    
    constructor(subject = '', dueDate = new Date(), isCompleted = false) {
        this.#subject = subject;
        this.#dueDate = dueDate;
        this.#isCompleted = isCompleted;
    }
    
    get subject() {
        return this.#subject;
    }
    
    get dueDate() {
        return this.#dueDate;
    }
    
    get isCompleted() {
        return this.#isCompleted;
    }
    
    set subject(newSubject) {
        if (typeof newSubject === 'string' && newSubject.length > 0) {
            this.#subject = newSubject;
        } else {
            console.error('Subject must be a non-empty string');
        }
    }
    
    set dueDate(newDate) {
        if (newDate instanceof Date && !isNaN(newDate)) {
            this.#dueDate = newDate;
        } else {
            console.error('Due date must be a valid Date object');
        }
    }
    
    set isCompleted(completed) {
        if (typeof completed === 'boolean') {
            this.#isCompleted = completed;
        } else {
            console.error('isCompleted must be a boolean');
        }
    }
    
    show() {
        console.log('=== Homework Details ===');
        console.log(`Subject: ${this.#subject}`);
        console.log(`Due Date: ${this.#dueDate.toLocaleDateString()}`);
        console.log(`Completed: ${this.#isCompleted}`);
        console.log(`Days until deadline: ${this.#calculateDaysUntilDeadline()}`);
    }
    
    delete() {
        console.log(`Homework "${this.#subject}" has been deleted`);
        this.#subject = null;
        this.#dueDate = null;
        this.#isCompleted = null;
    }
    
    copy() {
        return this;
    }
    
    #calculateDaysUntilDeadline() {
        const now = new Date();
        const diffTime = this.#dueDate - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays > 0 ? diffDays : 0;
    }
    
    static clone(original) {
        return new Homework(original.subject, new Date(original.dueDate), original.isCompleted);
    }
}

// ExtendedHomework.js
class ExtendedHomework extends Homework {
    #difficultyLevel;
    
    constructor(subject = '', dueDate = new Date(), isCompleted = false, difficultyLevel = 'medium') {
        super(subject, dueDate, isCompleted);
        this.#difficultyLevel = difficultyLevel;
    }
    
    get difficultyLevel() {
        return this.#difficultyLevel;
    }
    
    set difficultyLevel(level) {
        const validLevels = ['easy', 'medium', 'hard', 'very hard'];
        if (validLevels.includes(level)) {
            this.#difficultyLevel = level;
        } else {
            console.error('Difficulty level must be one of: easy, medium, hard, very hard');
        }
    }
    
    show() {
        console.log('=== Extended Homework Details ===');
        console.log(`Subject: ${this.subject}`);
        console.log(`Due Date: ${this.dueDate.toLocaleDateString()}`);
        console.log(`Completed: ${this.isCompleted}`);
        console.log(`Difficulty: ${this.#difficultyLevel}`);
        console.log('================================');
    }
    
    copy() {
        return new ExtendedHomework(this.subject, new Date(this.dueDate), this.isCompleted, this.#difficultyLevel);
    }
    
    static clone(original) {
        return new ExtendedHomework(
            original.subject, 
            new Date(original.dueDate), 
            original.isCompleted, 
            original.difficultyLevel
        );
    }
}

// index.js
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