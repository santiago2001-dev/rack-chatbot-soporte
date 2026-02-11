// infrastructure/database/repositories/ButtonRepository.ts
import { ButtonModel } from "../models/ButtonModel";

export class ButtonRepository {
  async getByStep(step: number) {
    return ButtonModel.findAll({ where: { step } });
  }
}
