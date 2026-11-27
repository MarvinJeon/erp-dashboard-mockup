import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
} from "recharts"
import {
  BoxIcon,
  CircleDollarSignIcon,
  LayoutDashboardIcon,
  PackageIcon,
  SearchIcon,
  ShoppingCartIcon,
  TruckIcon,
  UsersIcon,
  WalletIcon,
  TrendingUpIcon,
  TrendingDownIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TooltipProvider } from "@/components/ui/tooltip"

const menu = [
  { label: "대시보드", icon: LayoutDashboardIcon, active: true },
  { label: "판매 / 주문", icon: ShoppingCartIcon },
  { label: "재고 관리", icon: BoxIcon },
  { label: "구매 / 발주", icon: PackageIcon },
  { label: "배송", icon: TruckIcon },
]
const menu2 = [
  { label: "회계", icon: WalletIcon },
  { label: "거래처", icon: UsersIcon },
]

const kpis = [
  { title: "이번 달 매출", value: "₩482,300,000", delta: "+12.4%", up: true, icon: CircleDollarSignIcon },
  { title: "신규 주문", value: "1,284건", delta: "+8.1%", up: true, icon: ShoppingCartIcon },
  { title: "미수금", value: "₩63,900,000", delta: "-3.2%", up: false, icon: WalletIcon },
  { title: "재고 부족 품목", value: "17개", delta: "+4건", up: false, icon: BoxIcon },
]

const monthly = [
  { month: "1월", sales: 320, purchase: 210 },
  { month: "2월", sales: 280, purchase: 190 },
  { month: "3월", sales: 360, purchase: 240 },
  { month: "4월", sales: 410, purchase: 260 },
  { month: "5월", sales: 390, purchase: 270 },
  { month: "6월", sales: 450, purchase: 290 },
  { month: "7월", sales: 482, purchase: 310 },
]
const monthlyConfig = {
  sales: { label: "매출", color: "var(--chart-1)" },
  purchase: { label: "매입", color: "var(--chart-3)" },
} satisfies ChartConfig

const dept = [
  { team: "영업", amount: 182 },
  { team: "생산", amount: 144 },
  { team: "물류", amount: 96 },
  { team: "관리", amount: 60 },
]
const deptConfig = {
  amount: { label: "백만원", color: "var(--chart-2)" },
} satisfies ChartConfig

type Status = "완료" | "배송중" | "결제대기" | "취소"
const statusVariant: Record<Status, "default" | "secondary" | "outline" | "destructive"> = {
  완료: "default",
  배송중: "secondary",
  결제대기: "outline",
  취소: "destructive",
}
const orders: { id: string; client: string; item: string; amount: string; status: Status }[] = [
  { id: "SO-20481", client: "한빛전자", item: "컨트롤러 보드 x 200", amount: "₩18,400,000", status: "완료" },
  { id: "SO-20480", client: "대성산업", item: "서보모터 x 40", amount: "₩9,600,000", status: "배송중" },
  { id: "SO-20479", client: "미래테크", item: "센서 모듈 x 500", amount: "₩12,250,000", status: "결제대기" },
  { id: "SO-20478", client: "정원물산", item: "배터리 팩 x 120", amount: "₩7,800,000", status: "완료" },
  { id: "SO-20477", client: "누리로직스", item: "포장 박스 x 3,000", amount: "₩2,100,000", status: "취소" },
]

const stock = [
  { name: "컨트롤러 보드", qty: 1240, pct: 82 },
  { name: "서보모터", qty: 310, pct: 46 },
  { name: "센서 모듈", qty: 95, pct: 18 },
  { name: "배터리 팩", qty: 420, pct: 61 },
]

export function App() {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 px-2 py-1.5">
              <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <LayoutDashboardIcon />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-semibold">Acme ERP</span>
                <span className="text-xs text-muted-foreground">목업 데모</span>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>업무</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menu.map((m) => (
                    <SidebarMenuItem key={m.label}>
                      <SidebarMenuButton isActive={m.active}>
                        <m.icon />
                        <span>{m.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>관리</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menu2.map((m) => (
                    <SidebarMenuItem key={m.label}>
                      <SidebarMenuButton>
                        <m.icon />
                        <span>{m.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center gap-2 px-2 py-1.5">
              <Avatar>
                <AvatarFallback>김</AvatarFallback>
              </Avatar>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-medium">김재무</span>
                <span className="text-xs text-muted-foreground">재무팀장</span>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header className="flex h-14 items-center gap-3 border-b px-4">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-5" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>대시보드</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="relative ml-auto w-64 max-w-full">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input className="pl-8" placeholder="주문, 거래처 검색" />
            </div>
          </header>

          <main className="flex flex-col gap-4 p-4">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {kpis.map((k) => (
                <Card key={k.title}>
                  <CardHeader>
                    <CardDescription>{k.title}</CardDescription>
                    <CardTitle className="text-2xl">{k.value}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="secondary">
                      {k.up ? (
                        <TrendingUpIcon data-icon="inline-start" />
                      ) : (
                        <TrendingDownIcon data-icon="inline-start" />
                      )}
                      {k.delta}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>월별 매출 / 매입</CardTitle>
                  <CardDescription>단위: 백만원</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={monthlyConfig} className="h-64 w-full">
                    <AreaChart data={monthly}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="month" tickLine={false} axisLine={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area dataKey="purchase" type="monotone" fill="var(--color-purchase)" fillOpacity={0.25} stroke="var(--color-purchase)" />
                      <Area dataKey="sales" type="monotone" fill="var(--color-sales)" fillOpacity={0.35} stroke="var(--color-sales)" />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>부서별 비용</CardTitle>
                  <CardDescription>이번 달 집행액</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={deptConfig} className="h-64 w-full">
                    <BarChart data={dept}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="team" tickLine={false} axisLine={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="amount" fill="var(--color-amount)" radius={4} />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>최근 주문</CardTitle>
                  <CardDescription>최근 5건</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>주문번호</TableHead>
                        <TableHead>거래처</TableHead>
                        <TableHead className="hidden md:table-cell">품목</TableHead>
                        <TableHead className="text-right">금액</TableHead>
                        <TableHead>상태</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orders.map((o) => (
                        <TableRow key={o.id}>
                          <TableCell className="font-medium">{o.id}</TableCell>
                          <TableCell>{o.client}</TableCell>
                          <TableCell className="hidden md:table-cell">{o.item}</TableCell>
                          <TableCell className="text-right">{o.amount}</TableCell>
                          <TableCell>
                            <Badge variant={statusVariant[o.status]}>{o.status}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>재고 현황</CardTitle>
                  <CardDescription>안전재고 대비 비율</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  {stock.map((s) => (
                    <div key={s.name} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span>{s.name}</span>
                        <span className="text-muted-foreground">
                          {s.qty.toLocaleString()}개
                        </span>
                      </div>
                      <Progress value={s.pct} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}

export default App
