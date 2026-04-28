// Define an interface for test user
interface TestUser {
    username: string
    password: string
    isAdmin: boolean
}

//Create two users
const adminUser: TestUser = {
    username: "admin",
    password: "admin@123",
    isAdmin: true
}

const regularUser: TestUser = {
    username: "john",
    password: "john@123",
    isAdmin: false
}

//Write a function that prints user info
const printUser = (user:TestUser): void => {
    console.log(`Username: ${user.username}`)
    console.log(`Is Admin: ${user.isAdmin}`)
}

printUser(adminUser)
printUser(regularUser) 