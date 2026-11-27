import type { SvgIconComponent } from "@mui/icons-material";
import AddOutlined from "@mui/icons-material/AddOutlined";
import CalendarTodayOutlined from "@mui/icons-material/CalendarTodayOutlined";
import CenterFocusStrongOutlined from "@mui/icons-material/CenterFocusStrongOutlined";
import CheckCircleOutlined from "@mui/icons-material/CheckCircleOutlined";
import CheckOutlined from "@mui/icons-material/CheckOutlined";
import ChevronLeftOutlined from "@mui/icons-material/ChevronLeftOutlined";
import ChevronRightOutlined from "@mui/icons-material/ChevronRightOutlined";
import CloseOutlined from "@mui/icons-material/CloseOutlined";
import ContentCopyOutlined from "@mui/icons-material/ContentCopyOutlined";
import DeleteOutlined from "@mui/icons-material/DeleteOutlined";
import EditOutlined from "@mui/icons-material/EditOutlined";
import ErrorOutlineOutlined from "@mui/icons-material/ErrorOutlineOutlined";
import ExpandLessOutlined from "@mui/icons-material/ExpandLessOutlined";
import ExpandMoreOutlined from "@mui/icons-material/ExpandMoreOutlined";
import FileDownloadOutlined from "@mui/icons-material/FileDownloadOutlined";
import FileUploadOutlined from "@mui/icons-material/FileUploadOutlined";
import FilterAltOutlined from "@mui/icons-material/FilterAltOutlined";
import InboxOutlined from "@mui/icons-material/InboxOutlined";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import LayersOutlined from "@mui/icons-material/LayersOutlined";
import MapOutlined from "@mui/icons-material/MapOutlined";
import MenuOutlined from "@mui/icons-material/MenuOutlined";
import MoreVertOutlined from "@mui/icons-material/MoreVertOutlined";
import OpenInNewOutlined from "@mui/icons-material/OpenInNewOutlined";
import RefreshOutlined from "@mui/icons-material/RefreshOutlined";
import RemoveOutlined from "@mui/icons-material/RemoveOutlined";
import SaveOutlined from "@mui/icons-material/SaveOutlined";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import SortOutlined from "@mui/icons-material/SortOutlined";
import TuneOutlined from "@mui/icons-material/TuneOutlined";
import VisibilityOffOutlined from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlined from "@mui/icons-material/VisibilityOutlined";
import WarningAmberOutlined from "@mui/icons-material/WarningAmberOutlined";
import { Lasso, Ruler, Spline, type LucideIcon } from "lucide-react";

/** One icon per action, in every app. MUI Outlined first; lucide only where MUI has no fitting icon. */
export type IconSource = { kind: "mui"; component: SvgIconComponent } | { kind: "lucide"; component: LucideIcon };

const mui = (component: SvgIconComponent): IconSource => ({ kind: "mui", component });
const lucide = (component: LucideIcon): IconSource => ({ kind: "lucide", component });

export const ICONS = {
    // Actions
    add: mui(AddOutlined),
    remove: mui(RemoveOutlined),
    edit: mui(EditOutlined),
    delete: mui(DeleteOutlined),
    save: mui(SaveOutlined),
    copy: mui(ContentCopyOutlined),
    download: mui(FileDownloadOutlined),
    upload: mui(FileUploadOutlined),
    refresh: mui(RefreshOutlined),
    openExternal: mui(OpenInNewOutlined),
    // Search and filter
    search: mui(SearchOutlined),
    filter: mui(FilterAltOutlined),
    adjust: mui(TuneOutlined),
    sort: mui(SortOutlined),
    clear: mui(CloseOutlined),
    close: mui(CloseOutlined),
    // Navigation
    menu: mui(MenuOutlined),
    more: mui(MoreVertOutlined),
    expand: mui(ExpandMoreOutlined),
    collapse: mui(ExpandLessOutlined),
    next: mui(ChevronRightOutlined),
    previous: mui(ChevronLeftOutlined),
    // Status
    check: mui(CheckOutlined),
    success: mui(CheckCircleOutlined),
    info: mui(InfoOutlined),
    warning: mui(WarningAmberOutlined),
    error: mui(ErrorOutlineOutlined),
    // Objects
    settings: mui(SettingsOutlined),
    calendar: mui(CalendarTodayOutlined),
    empty: mui(InboxOutlined),
    show: mui(VisibilityOutlined),
    hide: mui(VisibilityOffOutlined),
    // Map
    map: mui(MapOutlined),
    layers: mui(LayersOutlined),
    zoomTo: mui(CenterFocusStrongOutlined),
    measure: lucide(Ruler),
    selectArea: lucide(Lasso),
    drawLine: lucide(Spline),
} as const satisfies Record<string, IconSource>;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];
