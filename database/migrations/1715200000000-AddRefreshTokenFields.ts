import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddRefreshTokenFields1715200000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns('users', [
      new TableColumn({
        name: 'refreshTokenHash',
        type: 'varchar',
        isNullable: true,
      }),
      new TableColumn({
        name: 'refreshTokenExpire',
        type: 'timestamp',
        isNullable: true,
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('users', 'refreshTokenExpire');
    await queryRunner.dropColumn('users', 'refreshTokenHash');
  }
}

