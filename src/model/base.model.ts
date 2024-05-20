import { Model, ModelOptions, QueryBuilder, QueryContext } from "objection";
import { softDelete } from "../utils/objection.util";

export class BaseModel extends softDelete(Model) {
    created_at?: string | undefined;
    updated_at?: string | undefined;
    deleted_at?: string | undefined;
    deleted_by?: string | undefined;

    static query(...args: any[]): QueryBuilder<BaseModel> {
        const query = super.query<BaseModel>(...args);
        return query.whereNotDeleted();
    }

    static withDeleted(...args: any[]) {
        const query = super.query(...args);
        return query;
    }

    $beforeInsert() {
        this.created_at = new Date().toISOString();
    }

    $beforeUpdate(opt: ModelOptions, queryContext: QueryContext): void | Promise<any> {
        if (queryContext.softDelete) {
            if (queryContext && queryContext.deleted_by) {
                // Set the deleted_by field before deleting
                this.deleted_by = queryContext.deleted_by;
            }
        } else {
            this.updated_at = new Date().toISOString();
        }
    }
}