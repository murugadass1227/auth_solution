import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddOtpFieldsToUser1715000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns('users', [
      new TableColumn({
        name: 'otp',
        type: 'varchar',
        isNullable: true,
      }),
      new TableColumn({
        name: 'otpExpire',
        type: 'timestamp',
        isNullable: true,
      }),
      new TableColumn({
        name: 'isVerified',
        type: 'boolean',
        default: false,
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('users', 'isVerified');
    await queryRunner.dropColumn('users', 'otpExpire');
    await queryRunner.dropColumn('users', 'otp');
  }
}
