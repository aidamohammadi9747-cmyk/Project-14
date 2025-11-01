const user = {
    firstName : 'Aida',
    lastName : 'Mohammadi',
    balance : 0,
    boxes : [0, 0, 0, 0],

    deposit : function(amount = 0, box_id = null){
        if(box_id != null){
            this.boxes[box_id] += amount;
        }else{
            this.balance += amount;
        }

        this.displayMessage('Your deposit successfully received. The new total balance is: ' + this.totalBalance());
    },

    withdraw : function(amount, box_id = null){
        if(box_id != null){
            if(this.boxes[box_id] < amount){
                return this.notEnoughBalance();
            }
            this.boxes[box_id] -= amount;
            this.displayMessage('Your withdraw successfully reduced. The new box' + box_id + ' balance is: ' + this.boxes[box_id]);
            return;
        }

        if(this.balance < amount || (this.balance - amount) < 10000){
            return this.notEnoughBalance();
        }

        this.balance -= amount;
        this.displayMessage('Your withdraw successfully reduced. The new total balance is: ' + this.totalBalance());
    },

    //  انتقال از موجودی اصلی به باکس
    transferToBox: function(amount, box_id){
        if(this.balance < amount || (this.balance - amount) < 10000){
            return this.notEnoughBalance();
        }
        this.balance -= amount;
        this.boxes[box_id] += amount;
        this.displayMessage(`Transferred ${amount} from balance to Box${box_id}. New balance: ${this.balance}, Box${box_id}: ${this.boxes[box_id]}`);
    },

    // انتقال از باکس به موجودی اصلی
    transferFromBox: function(box_id, amount){
        if(this.boxes[box_id] < amount){
            return this.notEnoughBalance();
        }
        this.boxes[box_id] -= amount;
        this.balance += amount;
        this.displayMessage(`Transferred ${amount} from Box${box_id} to balance. New balance: ${this.balance}, Box${box_id}: ${this.boxes[box_id]}`);
    },

    totalBalance : function(){
        let total = this.balance + this.boxes[0] + this.boxes[1] + this.boxes[2] + this.boxes[3];
        return total;
    },

    notEnoughBalance : function() {
        console.log('Your balance is not enough!');
        this.displayMessage('Your balance is not enough!');
    },

    displayMessage : function(text){
        let message = 'BlueBank :: ** ' + text + ' ** ! <br>';
        document.body.innerHTML += message;
        console.log(message);
    }
};


user.deposit(50000);
user.deposit(20000, 2);
user.transferToBox(10000, 1);     // از بالانس به باکس ۱
user.transferFromBox(2, 5000);    // از باکس ۲ به بالانس
