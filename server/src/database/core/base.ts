
export abstract class ModelBase<T, S extends { name: string, schema: any }> {

  get name() {
    return (this.constructor as unknown as S).name;
  }

  get schema() {
    return (this.constructor as unknown as S).schema;
  }

  constructor(
    readonly data: T,
  ) {}

}
