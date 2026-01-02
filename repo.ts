import db from "./db";

export default class UserRepo {
    static async createUser (userName :string,userEmail:string){
        const insert = db.prepare(`INSERT INTO users (username,email) VALUES (?,?) ON CONFLICT(email) DO NOTHING RETURNING *`)
        const info = insert.run(userName,userEmail)
        console.log(info)
        return info
    }
    static async updateUser(id:number,userName:string,userEmail:string){
        const update=db.prepare(`
            UPDATE users
            SET username= ?,email=?
            WHERE id=?
            RETURNING *
        `)
        const info=update.run(userName,userEmail,id)
        console.log(info)
        return info
    }
    static async getAllUsers(){
        const allUsers=db.prepare(`
              SELECT * FROM users
        `)
        let info=allUsers.all()
        console.log(info)
        return info
    }
    static async getUserById(id:number){
        const getUser=db.prepare(`
            SELECT * FROM users WHERE id=?
        `)
        let info=getUser.get(id)
        console.log(info)
        return info
    }
    static async deleteUser(id:number){
        const deleteUser=db.prepare(`
            DELETE FROM users WHERE id=?
        `)
        let info=deleteUser.run(id)
        console.log(info)
    }
}
