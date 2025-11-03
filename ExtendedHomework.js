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