import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;   

  @Column()
  fullname: string;   

  @Column({ unique: true })
  email: string;    

  @Column({ select: false })
  password: string;   

  @Column({ type: 'varchar', nullable: true })
  otp: string | null;

@Column({ type: 'timestamp', nullable: true })
otpExpire: Date | null;

@Column({ default: false })
isVerified: boolean;

}
