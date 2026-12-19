import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './user.schema';

@Injectable()
export class AdminSeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(AdminSeedService.name);

  private static readonly ADMIN_EMAIL = 'admin@admin.it';
  private static readonly ADMIN_PASSWORD = 'admin';

  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    const existingAdmin = await this.userModel
      .findOne({ role: 'ADMIN' })
      .exec();
    if (existingAdmin) {
      return;
    }

    const existingEmail = await this.userModel
      .findOne({ email: AdminSeedService.ADMIN_EMAIL })
      .exec();
    if (existingEmail) {
      this.logger.warn(
        `Utente con email ${AdminSeedService.ADMIN_EMAIL} già esistente ma non ADMIN: seed saltato.`,
      );
      return;
    }

    const hashedPassword = await bcrypt.hash(
      AdminSeedService.ADMIN_PASSWORD,
      10,
    );

    try {
      await this.userModel.create({
        email: AdminSeedService.ADMIN_EMAIL,
        password: hashedPassword,
        role: 'ADMIN',
        profileUpdatePending: false,
      });

      this.logger.log(
        `Utente ADMIN creato al boot: ${AdminSeedService.ADMIN_EMAIL}`,
      );
    } catch (err: any) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      if (err?.code === 11000) {
        this.logger.warn(
          `Seed ADMIN già eseguito in parallelo (${AdminSeedService.ADMIN_EMAIL}).`,
        );
        return;
      }
      throw err;
    }
  }
}
