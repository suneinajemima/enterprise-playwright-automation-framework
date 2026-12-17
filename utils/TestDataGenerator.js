import { faker } from '@faker-js/faker';
import crypto from 'node:crypto';
export class TestDataGenerator{
    getFirstName(){
        return faker.person.firstName();
        
    }
    getLastName(){
        return faker.person.lastName();
       
    }

    getEmailId(firstName){
        return `${firstName}${faker.string.uuid()}@example.com`
    }

    getPassword() {
    const uppercase = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    const lowercase = 'abcdefghijkmnopqrstuvwxyz';
    const numbers = '23456789';
    const special = '!@#$%&*';

    const allCharacters = uppercase + lowercase + numbers + special;

    const password = [
        this.randomCharacter(uppercase),
        this.randomCharacter(lowercase),
        this.randomCharacter(numbers),
        this.randomCharacter(special)
    ];

    for (let i = 0; i < 8; i++) {
        password.push(this.randomCharacter(allCharacters));
    }

    for (let i = password.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [password[i], password[j]] = [password[j], password[i]];
}
return password.join('');
}
randomCharacter(characters) {
    return characters[crypto.randomInt(characters.length)];
}

generateUser() {
    const firstName = this.getFirstName();
    const lastName = this.getLastName();
    const emailId= this.getEmailId(firstName);
    const password= this.getPassword();
    return {
        "First Name":firstName,
        "Last Name": lastName,
        "Email id" : emailId,
        "Password": password
    }
}
}