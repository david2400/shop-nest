export interface IGenericServices<D> {
  restoreById(id: number): Promise<D>

  findOne(id: number): Promise<D>

  findAll(): Promise<D[]>
}
