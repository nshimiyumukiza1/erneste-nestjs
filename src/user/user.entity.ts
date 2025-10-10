
import { Entity,PrimaryGeneratedColumn,Column} from "typeorm";

@Entity('users')
export class User{
    @PrimaryGeneratedColumn()
    id:string
    
    @Column()
    names:string

    @Column()
    email:string

    @Column()
    password:string
}
