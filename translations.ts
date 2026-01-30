export type Language = 'en' | 'ja';

export const translations = {
  en: {
    appName: "GoDo",
    searchPlaceholder: "Search tasks...",
    boardTitle: "Board",
    boardDesc: "Manage tasks and track progress.",
    invite: "Invite",
    newTask: "New Task",
    workspaces: "Workspaces",
    status: {
      TODO: "To Do",
      DOING: "In Progress",
      DONE: "Done"
    },
    priority: {
      LOW: "Low",
      MEDIUM: "Medium",
      HIGH: "High"
    },
    modal: {
      editTask: "Edit Task",
      newTask: "New Task",
      title: "Title",
      titlePlaceholder: "What needs to be done?",
      desc: "Description",
      descPlaceholder: "Add details...",
      assignee: "Assignee",
      unassigned: "Unassigned",
      priority: "Priority",
      dueDate: "Due Date",
      status: "Status",
      cancel: "Cancel",
      save: "Save Changes",
      create: "Create Task",
      inviteTitle: "Invite to Project",
      emailLabel: "Email Address",
      send: "Send",
      orShare: "or share link",
      copy: "Copy",
      copied: "Copied!"
    },
    emptyState: "Drop tasks here",
    deleteConfirm: "Are you sure you want to delete this task?"
  },
  ja: {
    appName: "GoDo",
    searchPlaceholder: "タスクを検索...",
    boardTitle: "タスクボード",
    boardDesc: "タスクの進捗を管理します。",
    invite: "招待",
    newTask: "新規タスク",
    workspaces: "ワークスペース",
    status: {
      TODO: "未着手",
      DOING: "進行中",
      DONE: "完了"
    },
    priority: {
      LOW: "低",
      MEDIUM: "中",
      HIGH: "高"
    },
    modal: {
      editTask: "タスクの編集",
      newTask: "タスクの作成",
      title: "タイトル",
      titlePlaceholder: "何をすべきですか？",
      desc: "詳細",
      descPlaceholder: "詳細を入力...",
      assignee: "担当者",
      unassigned: "未割り当て",
      priority: "優先度",
      dueDate: "期限",
      status: "ステータス",
      cancel: "キャンセル",
      save: "保存",
      create: "作成",
      inviteTitle: "プロジェクトへ招待",
      emailLabel: "メールアドレス",
      send: "送信",
      orShare: "またはリンクを共有",
      copy: "コピー",
      copied: "コピー完了!"
    },
    emptyState: "タスクをここにドロップ",
    deleteConfirm: "本当にこのタスクを削除しますか？"
  }
};
