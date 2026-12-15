# dsh-turn-rail-right

把 DeepSeek Harness 网页版对话的轮次导航条从聊天区左边缘移到右边缘：刻度贴右、激活刻度向左伸展、悬停预览在导航条左侧展开。聊天区右侧的留白放不下导航条时，它会自动隐藏。

Moves the conversation turn-navigation rail of the DeepSeek Harness web app from the left edge of the chat to the right edge. Ticks align right, the active tick grows leftwards, and the hover preview opens to the left. The rail hides when the chat's end gutter is too narrow to hold it.

## Install

Download the release tarball from [Releases](https://github.com/lushiyu5945/dsh-turn-rail-right/releases) and install it in DeepSeek Harness:

- In the app: **Plugins → Add plugin**, paste the tarball URL.
- Or with the CLI:

  ```sh
  dsh plugin add https://github.com/lushiyu5945/dsh-turn-rail-right/releases/latest/download/dsh-turn-rail-right.tgz
  ```

Requirements: DeepSeek Harness `^0.3.0-rc.2` (web).

## Details

See [docs/DETAIL.md](docs/DETAIL.md). Turn the plugin off in Plugin Manager to restore the original left-side rail.

## License

MIT
