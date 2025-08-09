import { HiOutlineCurrencyDollar, HiOutlineViewGrid } from "react-icons/hi";
import Stat from "../../UI/Stat";
import { HiOutlineWallet } from "react-icons/hi2";
import { toPersianNumbersWithComma } from "../../utils/toPersianNumbers";

function Stats({ proposals }) {
  const numOfProposals = proposals.length;
  const acceptedProposals = proposals.filter((p) => p.status === 2);
  const balance = acceptedProposals.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-8">
      <Stat
        icon={<HiOutlineViewGrid className="size-20" />}
        value={numOfProposals}
        title="درخواست ها"
        color="primary"
      />

      <Stat
        icon={<HiOutlineCurrencyDollar className="size-20" />}
        value={acceptedProposals.length}
        title="درخواست های تایید شده"
        color="green"
      />

      <Stat
        icon={<HiOutlineWallet className="size-20" />}
        value={toPersianNumbersWithComma(balance)}
        title="موجودی"
        color="yellow"
      />
    </div>
  );
}

export default Stats;
