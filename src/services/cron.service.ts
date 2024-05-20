import dayjs from "dayjs";
import logger from "../utils/logger";

const CronServices = {
    async syncData() {
        try {
            logger.info(`sync data started at ${dayjs()}`);

            logger.info(`sync data finished at ${dayjs()}`);
        } catch (error: any) {
            logger.error(`sync data error at looping lpse ${dayjs()} : ${error ?? '-'} \n Stack : ${error?.stack}`);
        }
    }
}

export default CronServices;